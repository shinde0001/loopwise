use std::mem::size_of;

#[allow(dead_code)]
#[repr(C)]
struct Wasteful {
    class: u8,
    seat: u32,
    deck: u16,
}

#[allow(dead_code)]
#[repr(C)]
struct Tidy {
    seat: u32,
    deck: u16,
    class: u8,
}

#[allow(dead_code)]
struct Free {
    class: u8,
    seat: u32,
    deck: u16,
}

fn main() {
    println!("repr(C), as written:  {}", size_of::<Wasteful>());
    println!("repr(C), big first:   {}", size_of::<Tidy>());
    println!("normal Rust struct:   {}", size_of::<Free>());
}
