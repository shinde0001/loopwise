use std::sync::mpsc;
use std::thread;

fn main() {
    let (tx, rx) = mpsc::channel();
    let machine = thread::spawn(move || {
        tx.send(String::from("sold 3 tickets")).unwrap();
        tx.send(String::from("sold 5 tickets")).unwrap();
        tx.send(String::from("closing")).unwrap();
    });
    for message in rx {
        println!("office got: {}", message);
    }
    machine.join().unwrap();
}
