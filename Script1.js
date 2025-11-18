
        function searchProperty() {
            const searchInput = document.getElementById('search-input').value.toLowerCase();
            const propertyListings = document.getElementsByClassName('property-listing');

            for (let i = 0; i < propertyListings.length; i++) {
                const propertyTitle = propertyListings[i].getElementsByTagName('h2')[0].innerText.toLowerCase();
                const propertyLocation = propertyListings[i].getElementsByClassName('location')[0].innerText.toLowerCase();

                if (propertyTitle.includes(searchInput) || propertyLocation.includes(searchInput)) {
                    propertyListings[i].style.display = 'block';
                } else {
                    propertyListings[i].style.display = 'none';
                    
                }
            }
        }

    //enter button
        function enterpress(event) {
            
            if (event.key === 'Enter') {
                searchProperty();
            
            } 
        }

        
        
  
        
    const prevLink = document.querySelector('.prev-link');
    const nextLink = document.querySelector('.next-link');
    const pageLinks = document.querySelectorAll('.page-link');
    
    prevLink.addEventListener('click', function() {
        // Add logic to go to previous page
        console.log('Going to previous page');
    });
    
    nextLink.addEventListener('click', function() {
        // Add logic to go to next page
        console.log('Going to next page');
    });
    
    pageLinks.forEach(function(pageLink) {
        pageLink.addEventListener('click', function() {
            // Add logic to go to specific page
            console.log('Going to page ' + this.textContent);
        });
    });



  