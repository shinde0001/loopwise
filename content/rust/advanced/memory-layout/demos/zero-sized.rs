use std::mem::size_of;

struct Marker;

fn main() {
    println!("(): {}", size_of::<()>());
    println!("Marker: {}", size_of::<Marker>());
    println!("[u32; 0]: {}", size_of::<[u32; 0]>());
    println!("[u16; 5]: {}", size_of::<[u16; 5]>());
}
