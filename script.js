function reveal(){
    const elements = document.querySelectorAll('.reveal');

    elements.forEach(el => {
        const top = el.getBoundingClientRect().top;
        const visiblePoint = window.innerHeight - 100;

        if(top < visiblePoint){
            el.classList.add('active');
        }
    });
}
function OpenEM(){
    document.getElementById("EMModal").style.display="block";   
}
function closeEM(){
    document.getElementById("EMModal").style.display="none";
}

function OpenEmbedded(){
    document.getElementById("EmbeddedModal").style.display="block";   
}
function closeEmbedded(){
    document.getElementById("EmbeddedModal").style.display="none";
}

function OpenFP(){
    document.getElementById("FundamentalModal").style.display="block";

}
function closeFP(){
    document.getElementById("FundamentalModal").style.display="none";
}

/* multimedia */
function OpenML(){
    document.getElementById("multiModal").style.display="block";    
}
function closeMulmed(){
    document.getElementById("multiModal").style.display="none";
}

window.addEventListener('scroll', reveal);
reveal();