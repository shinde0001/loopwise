use std::mem::size_of;

#[repr(C)]
struct Message {
    id: u64,
    count: u32,
    kind: u8,
    flag: u8,
}

fn main() {
    let m = Message { kind: 1, id: 2, flag: 3, count: 4 };
    println!("{} {} {} {}", m.kind, m.id, m.flag, m.count);
    println!("size {}", size_of::<Message>());
}
