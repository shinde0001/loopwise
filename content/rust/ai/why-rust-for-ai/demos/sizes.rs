use std::mem::size_of;

fn main() {
    let weights: usize = 2_000_000;
    println!("f32: {} bytes", weights * size_of::<f32>());
    println!("f64: {} bytes", weights * size_of::<f64>());
    println!("u8:  {} bytes", weights * size_of::<u8>());
}
