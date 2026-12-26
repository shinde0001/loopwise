use std::sync::Mutex;

fn main() {
    let seats = Mutex::new(5);
    {
        let mut guard = seats.lock().unwrap();
        *guard += 1;
    }
    println!("{:?}", seats.lock().unwrap());
}
