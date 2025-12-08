-- Create community_contributions table for the Contribute page
CREATE TABLE public.community_contributions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  monster_type TEXT, -- e.g., "Resource", "Institutional", "Student", etc.
  context TEXT, -- Where they encountered this monster (K-12, Higher Ed, Corporate, etc.)
  strategies TEXT, -- How they've tried to defeat it
  status TEXT NOT NULL DEFAULT 'pending', -- pending, approved, rejected
  votes INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.community_contributions ENABLE ROW LEVEL SECURITY;

-- Anyone can view approved contributions
CREATE POLICY "Anyone can view approved contributions" 
ON public.community_contributions 
FOR SELECT 
USING (status = 'approved' OR auth.uid() = user_id);

-- Authenticated users can create their own contributions
CREATE POLICY "Users can create their own contributions" 
ON public.community_contributions 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Users can update their own contributions
CREATE POLICY "Users can update their own contributions" 
ON public.community_contributions 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Users can delete their own contributions
CREATE POLICY "Users can delete their own contributions" 
ON public.community_contributions 
FOR DELETE 
USING (auth.uid() = user_id);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_community_contributions_updated_at
BEFORE UPDATE ON public.community_contributions
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();