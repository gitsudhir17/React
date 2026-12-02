import Card from "./components/Card";


const App = () => {


  const properties = [
    {
      id: 1,
      houseImage: "https://imgs.search.brave.com/0s7-QROaeWBcOwJPAOb90DbmOQfDUGfdaous9CatwF8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE3/NDgwNjM1NzgxODUt/M2Q2ODEyMWIxMWZm/P2ZtPWpwZyZxPTYw/Jnc9MzAwMCZhdXRv/PWZvcm1hdCZmaXQ9/Y3JvcCZpeGxpYj1y/Yi00LjEuMCZpeGlk/PU5Id3hNakEzZkRB/PQ",
      purpose: "For Rent",
      propertyType: "Premium Family House",
      propertyAddress: {
        houseNo: "House No. 24",
        street: "Palm Residency, Sector 45",
        city: "Gurugram",
        state: "Haryana",
        pinCode: "122003"
      },
      amenities: [
        "4 Bedrooms",
        "3 Bathrooms",
        "1 Private Pool",
        "2 Parking Spaces",
        "Garden"
      ],
      owner: {
        name: "Rahul Sharma",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        contact: "+91 98765 43210"
      }
    },

    {
      id: 2,
      houseImage: "https://imgs.search.brave.com/LDFory9pLl345jxoh_Vczf7MrZqIoun6co6i33yKHZQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA1LzIwLzM4LzUy/LzM2MF9GXzUyMDM4/NTI5NF9KTFhDQTZY/T0E0TUJEdkFrY1Mw/M0N5aTl5bUgydjhy/cy5qcGc",
      purpose: "For Sale",
      propertyType: "Luxury Modern Villa",
      propertyAddress: {
        houseNo: "Villa No. 08",
        street: "Whitefield Main Road",
        city: "Bengaluru",
        state: "Karnataka",
        pinCode: "560066"
      },
      amenities: [
        "5 Bedrooms",
        "4 Bathrooms",
        "1 Private Pool",
        "Home Theatre",
        "3 Parking Spaces"
      ],
      owner: {
        name: "Priya Mehta",
        image: "https://imgs.search.brave.com/e2xhWWuJHbcZFfphAUThL3r9a0D8d4KNKaL8uHQyIEg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjUv/Mzc4LzY1NC9zbWFs/bC9tb2Rlcm4tbWlu/aW1hbGlzdC1ob3Vz/ZS1leHRlcmlvci1k/aXNwbGF5LWJ5LWdy/ZWVuLWdyYXNzLWZv/cmVncm91bmQtZnJl/ZS1waG90by5qcGc",
        contact: "+91 98765 12340"
      }
    },

    {
      id: 3,
      houseImage: "https://imgs.search.brave.com/_EfFBw0oXapN6TxYvU0GW6ob-ub90J9u7W4CR3c8-40/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNjAv/MDA0LzkyMS9zbWFs/bC9tb2Rlcm4taG91/c2UtYXJjaGl0ZWN0/dXJlLXN1YnVyYmFu/LWFyZWEtZXh0ZXJp/b3Itdmlldy1sdXNo/LWdhcmRlbi1iYWNr/Z3JvdW5kLWNvcHlz/cGFjZS1mcmVlLXBo/b3RvLmpwZWc",
      purpose: "For Rent",
      propertyType: "Contemporary Apartment",
      propertyAddress: {
        houseNo: "Flat No. 1204",
        street: "Oberoi Garden City, Goregaon",
        city: "Mumbai",
        state: "Maharashtra",
        pinCode: "400063"
      },
      amenities: [
        "3 Bedrooms",
        "2 Bathrooms",
        "Balcony",
        "Gym Access",
        "24/7 Security"
      ],
      owner: {
        name: "Amit Verma",
        houseImage: "https://imgs.search.brave.com/9o2zQc9jcoWQLecSoPJI260n5tjetWLzvBDNZKfebjg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzU5L2Q4/L2E4LzU5ZDhhODE3/Yzk0ODUxM2I3ZTA5/NzkyNjE1NzFlMTVk/LmpwZw",
        contact: "+91 98123 45678"
      }
    },

    {
      id: 4,
      houseImage: "https://imgs.search.brave.com/aIqieLWci7VCpZ-HuHVyPE-d3UH_6CDEdx7PiO0zcxk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAwLzYyLzEzLzI0/LzM2MF9GXzYyMTMy/NDI5X3B3OFc0cmMx/cUxsQ0FQOVNTOXBQ/RkRaeXlQSlpId3B3/LmpwZw",
      purpose: "For Sale",
      propertyType: "Premium Independent House",
      propertyAddress: {
        houseNo: "House No. 56",
        street: "Arera Colony, E-7",
        city: "Bhopal",
        state: "Madhya Pradesh",
        pinCode: "462016"
      },
      amenities: [
        "4 Bedrooms",
        "3 Bathrooms",
        "2 Parking Spaces"
      ],
      owner: {
        name: "Sneha Kapoor",
        image: "https://imgs.search.brave.com/YGO5t20qFAM0PGKdrXJrKERyYMQihJcRyL-pTFk63gU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2UxLzZj/L2I1L2UxNmNiNWQz/ZGZmNTdkY2EwYjE4/NjUxYWY1OWM0ZWMz/LmpwZw",
        contact: "+91 98901 23456"
      }
    },

    {
      id: 5,
      houseImage: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",
      purpose: "For Rent",
      propertyType: "Elegant Family Villa",
      propertyAddress: {
        houseNo: "Villa No. 19",
        street: "Adajan Road",
        city: "Surat",
        state: "Gujarat",
        pinCode: "395009"
      },
      amenities: [
        "4 Bedrooms",
        "4 Bathrooms",
        "Private Pool",
        "Terrace Garden",
        "Smart Home"
      ],
      owner: {
        name: "Karan Patel",
        image: "https://randomuser.me/api/portraits/men/52.jpg",
        contact: "+91 98250 12345"
      }
    },

    
  ];

  

  return (
    <div className='parent'>
      {properties.map(function(ele){
        return <Card image={ele.houseImage} for={ele.purpose} type={ele.propertyType} ownerName={ele.owner.name} ownerPhone={ele.owner.contact}/>
      })} 
    </div>
  )
}

export default App