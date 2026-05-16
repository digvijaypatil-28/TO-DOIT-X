/**
 * Smart Parser for AI-like task creation
 * Parses input like: "Meeting with team tomorrow at 10am !high #work"
 */
export const parseSmartTask = (input: string) => {
  const priorityMatch = input.match(/! (high|medium|low|urgent)/i);
  const categoryMatch = input.match(/#(\w+)/);
  
  let priority = 'medium';
  if (priorityMatch) priority = priorityMatch[1].toLowerCase();
  else if (input.toLowerCase().includes('!high')) priority = 'high';
  else if (input.toLowerCase().includes('!urgent')) priority = 'urgent';

  const category = categoryMatch ? categoryMatch[1] : 'Personal';
  
  // Clean title
  let title = input
    .replace(/!(high|medium|low|urgent)/gi, '')
    .replace(/#\w+/g, '')
    .trim();

  return { title, priority, category };
};
