
export const CheckTokenExpired = () =>{

    var retrievedObject = localStorage.getItem('userObject');
    var data = JSON.parse(retrievedObject);
    //console.log(data);
    var count =   (data!==null) ? Object.keys(data).length : 0 
if(count===0)
{

            return false;
}else {

        var expires_timestamp = new Date(data.expires).getTime();
            
        var timestamp_now = new Date().getTime(); 

        if(expires_timestamp > timestamp_now)

            return true;
        else
            return false;


}


}