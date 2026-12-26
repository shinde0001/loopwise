use std::mem::size_of;

fn main() {
    println!("u32: {}, Option<u32>: {}", size_of::<u32>(), size_of::<Option<u32>>());
    println!("&u32: {}, Option<&u32>: {}", size_of::<&u32>(), size_of::<Option<&u32>>());
    println!("Box<u32>: {}, Option<Box<u32>>: {}", size_of::<Box<u32>>(), size_of::<Option<Box<u32>>>());
    println!("bool: {}, Option<bool>: {}", size_of::<bool>(), size_of::<Option<bool>>());
}
