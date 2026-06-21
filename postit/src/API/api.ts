// import { json } from "node:stream/consumers";

export async function getNote(){
    const URL = "https://postit.zoul.dev/notes"
    try{
        const response = await fetch(URL);
        if (!response.ok) {
            throw new Error(`respnse status:${response.status}`);
        }
        const result = await response.json();
        console.log(result);

        return result.notes
    }
    catch(error){
        console.error(error.message);
    }


}

export async function getDetail(id:string){
    const URL = "https://postit.zoul.dev/notes/"+id
    try{
        const response = await fetch(URL);
        if (!response.ok) {
            throw new Error(`respnse status:${response.status}`);
        }
        const result = await response.json();
        // console.log(result);

        return result
    }
    catch(error){
        console.error(error.message);
    }


  }

 export async function createNote(data) {
  const URL = "https://postit.zoul.dev/notes";

  try {
    const response = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const errorText = await response.text();
      alert(" Erreur : " + (errorText || response.status));
      throw new Error(errorText || `Erreur ${response.status}`);
    }

    const result = await response.json();
    alert("Note créée avec succés");
    return result;

  } catch (error) {
    alert("Échec : " + error.message);
    return {
      success: false,
      message: error.message
    };
  }
}

export async function updateNote(id:string, data:any) {
  const URL = "https://postit.zoul.dev/notes/" + id;

  try {
    const response = await fetch(URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return {
        success: false,
        message: errorText || `Erreur ${response.status}`,
      };
    }

    const result = await response.json();
    return {
      success: true,
      data: result,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
}

export async function deleteNote(id :string){
  const URL = "https://postit.zoul.dev/notes/" + id;
  try {
    const response = await fetch(URL, {
      method: "DELETE",
    });

    if (!response.ok) {
      const errorText = await response.text();
      return {
        success: false,
        message: errorText || `Erreur ${response.status}`,
      };
    }

    return {
      success: true,
    };
  }
  catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
}



