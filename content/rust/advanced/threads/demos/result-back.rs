use std::thread;

fn main() {
    let a = thread::spawn(|| 20 + 22);
    let b = thread::spawn(|| String::from("Ash Bay"));
    let number: i32 = a.join().unwrap();
    let port: String = b.join().unwrap();
    println!("{} sold {} tickets", port, number);
}
