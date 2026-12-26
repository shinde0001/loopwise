use std::mem::{align_of, size_of};

fn main() {
    println!("u8   size {} align {}", size_of::<u8>(), align_of::<u8>());
    println!("u16  size {} align {}", size_of::<u16>(), align_of::<u16>());
    println!("u32  size {} align {}", size_of::<u32>(), align_of::<u32>());
    println!("u64  size {} align {}", size_of::<u64>(), align_of::<u64>());
    println!("bool size {} align {}", size_of::<bool>(), align_of::<bool>());
    println!("char size {} align {}", size_of::<char>(), align_of::<char>());
}
