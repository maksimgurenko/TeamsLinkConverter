// Function to find and convert the links
function convertTeamsLinks() {
    // Find all links that contain the Teams meetup-join URL pattern
    const links = document.querySelectorAll('a[href*="teams.microsoft.com/l/meetup-join"]');
    
    links.forEach(link => {
        // Skip if we've already converted this link
        if (link.dataset.teamsConverted) return;
        
        try {
            const href = link.href;
            
            // Check if it is wrapped in a Google redirect URL
            if (href.includes('google.com/url?q=')) {
                const urlObj = new URL(href);
                // The get() method automatically URL-decodes the parameter
                const targetUrl = urlObj.searchParams.get('q'); 
                
                if (targetUrl && targetUrl.includes('teams.microsoft.com')) {
                    // Replace 'https' with 'msteams'
                    link.href = targetUrl.replace(/^https:\/\//i, 'msteams://');
                    link.dataset.teamsConverted = "true";
                }
            } 
            // Also handle direct Teams links just in case
            else if (href.startsWith('https://teams.microsoft.com')) {
                link.href = href.replace(/^https:\/\//i, 'msteams://');
                link.dataset.teamsConverted = "true";
            }
        } catch (error) {
            console.error("Teams Link Converter: Error processing link", error);
        }
    });
}

// 1. Run initially in case links are already on the page
convertTeamsLinks();

// 2. Set up an observer to catch links as Gmail dynamically loads emails
const observer = new MutationObserver(() => {
    convertTeamsLinks();
});

// Start observing the whole document body for new elements
observer.observe(document.body, { 
    childList: true, 
    subtree: true 
});
