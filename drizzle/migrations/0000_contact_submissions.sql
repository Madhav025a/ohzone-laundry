CREATE TABLE public.contact_submissions (
 id uuid PRIMARY KEY,
 created_at timestamptz NOT NULL DEFAULT now(),
 full_name text NOT NULL CHECK (length(trim(full_name)) BETWEEN 1 AND 100),
 email text NOT NULL CHECK (length(email) BETWEEN 3 AND 255),
 phone text CHECK (length(phone) <= 30),
 topic text NOT NULL CHECK (topic IN ('commercial','residential','shelter','general')),
 facility_type text CHECK (length(facility_type) <= 100),
 daily_lbs numeric CHECK (daily_lbs > 0 AND daily_lbs <= 10000000),
 message text NOT NULL CHECK (length(trim(message)) BETWEEN 1 AND 5000)
);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE INDEX contact_submissions_email_created_idx ON public.contact_submissions(email, created_at);
CREATE FUNCTION public.limit_contact_submissions() RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 PERFORM pg_advisory_xact_lock(hashtextextended(lower(NEW.email), 0));
 IF EXISTS (SELECT 1 FROM public.contact_submissions WHERE id = NEW.id) THEN RETURN NULL; END IF;
 IF (SELECT count(*) FROM public.contact_submissions WHERE email = NEW.email AND created_at > now() - interval '15 minutes') >= 5 THEN
 RAISE EXCEPTION 'contact_rate_limit';
 END IF;
 RETURN NEW;
END;
$$;
CREATE TRIGGER contact_submission_limit BEFORE INSERT ON public.contact_submissions FOR EACH ROW EXECUTE FUNCTION public.limit_contact_submissions();