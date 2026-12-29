fn size_code(size: &str) -> Option<u8> {
    match size {
        "small" => Some(1),
        "medium" => Some(2),
        "large" => Some(3),
        _ => None,
    }
}

fn main() {
    for size in ["small", "large", "huge"] {
        println!("{} -> {:?}", size, size_code(size));
    }
}
