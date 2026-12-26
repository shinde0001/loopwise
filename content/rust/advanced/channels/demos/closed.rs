use std::sync::mpsc;

fn main() {
    let (tx, rx) = mpsc::channel();
    tx.send(7).unwrap();
    drop(tx);
    println!("{:?}", rx.recv());
    println!("{:?}", rx.recv());
}
