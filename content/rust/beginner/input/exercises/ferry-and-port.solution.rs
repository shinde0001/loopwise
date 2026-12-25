use std::io;

fn main() {
    let mut ferry = String::new();
    io::stdin().read_line(&mut ferry).expect("could not read the ferry");
    let mut port = String::new();
    io::stdin().read_line(&mut port).expect("could not read the port");
    let ferry = ferry.trim();
    let port = port.trim();
    println!("Ferry {} to {}", ferry, port);
    println!("NEXT: {}", port.to_uppercase());
}
