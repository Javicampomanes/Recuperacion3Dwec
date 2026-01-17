export const StorageManager = {
    save(data) {
        localStorage.setItem('dwec_recuperacion_data', JSON.stringify(data));
    },
    load() {
        const data = localStorage.getItem('dwec_recuperacion_data');
        return data ? JSON.parse(data) : [];
    }
};