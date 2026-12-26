use std::sync::mpsc;

fn main() {
    let (tx, rx) = mpsc::channel::<u32>();
    println!("{:?}", rx.try_recv());
    tx.send(5).unwrap();
    println!("{:?}", rx.try_recv());
    println!("{:?}", rx.try_recv());
    drop(tx);
    println!("{:?}", rx.try_recv());
}
