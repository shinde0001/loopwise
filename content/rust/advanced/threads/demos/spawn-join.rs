use std::thread;

fn main() {
    let helper = thread::spawn(|| {
        println!("The helper counts the tickets.");
    });
    helper.join().unwrap();
    println!("The main thread goes on.");
}
