   // Ferramenta que trabalha online usando fetch
   
  class MyCrudAPI {
   constructor(baseURL, options = {}) {
     this.baseURL = baseURL;

        this.headers = options.headers || {
           "Content-Type": "application/json",
           "myCRUD-API-Version": "1.0"
        };

        this.timeout = options.timeout || 5000; // Timeout de requisição de 5 segundos
   }

   // Envia a solicitação dos dados para a URL e coleta erros

   async request(endpoint = "", config = {}) {

    const res = await fetch(this.baseURL + endpoint, {
         ...config, 
          headers: this.headers

    });
        
     // Checa a response, retorna error se não obter os dados

        if(!res.ok) {
          throw new Error("Erro na requisição dos dados");
        }
        return res.json();
   }

    // Pega todos os dados
    
    async getAll () {
        return this.request();

    }

    // Pega dados por id
 
   async getById (id) {
     return this.request(`/${id}`);
   }

   // Cria um novo dado
    
   async create (data) {
     
     return this.request("", {
     method: "POST",
     body: JSON.stringify(data)
     });
   }

  // Atuaiza dados usando id

  async update (id, data) {

   return this.request(`/${id}`, {
   method:"PUT",
   body: JSON.stringify(data)
   }); 
  
}
     
  // Apaga dados    

 async delete (id) {
   
   return this.request(`/${id}`, {
    method: "DELETE"
   });

 }
}

window.MyCrudAPI = MyCrudAPI;