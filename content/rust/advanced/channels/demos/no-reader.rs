use std::sync::mpsc;

fn main() {
    let (tx, rx) = mpsc::channel();
    drop(rx);
    let result = tx.send(1);
    println!("{}", result.is_err());
}
