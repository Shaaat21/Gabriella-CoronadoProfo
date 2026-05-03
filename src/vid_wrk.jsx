import vid from './Gabyv.mp4'

function WorkProff() {
    return(
        <div id="work">
            <h1>Work Proof</h1>
            <p>Here's some work I've done.</p>
            <video controls>
                <source src={vid} type="video/mp4" />
            </video>
        </div>
    )
}


export default WorkProff;
