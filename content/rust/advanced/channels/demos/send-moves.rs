use std::sync::mpsc;

fn main() {
    let (tx, rx) = mpsc::channel();
    let report = String::from("Ash Bay is full");
    tx.send(report).unwrap();
    println!("sent: {}", report);
    println!("got: {}", rx.recv().unwrap());
}
