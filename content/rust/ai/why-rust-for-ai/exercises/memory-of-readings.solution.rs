use std::io;
use std::mem::size_of;

fn main() {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    let count: usize = line.trim().parse().unwrap();
    println!("u8: {} bytes", count * size_of::<u8>());
    println!("f32: {} bytes", count * size_of::<f32>());
    println!("f64: {} bytes", count * size_of::<f64>());
}
