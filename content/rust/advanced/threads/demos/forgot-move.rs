use std::thread;

fn main() {
    let id = 3;
    let handle = thread::spawn(|| {
        println!("machine {}", id);
    });
    handle.join().unwrap();
}
