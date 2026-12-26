use std::io;

// The size and the alignment of each type, as the lesson shows them.
fn info(name: &str) -> (u32, u32) {
    match name {
        "u8" | "bool" => (1, 1),
        "u16" => (2, 2),
        "u32" | "char" => (4, 4),
        "u64" | "f64" => (8, 8),
        _ => (0, 1),
    }
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut sum = 0;
    for _ in 0..n {
        let (size, _align) = info(&read_line());
        sum += size;
    }
    // A repr(C) struct places each field at the next multiple of its alignment.
    // Its size is rounded up to the largest alignment.
    println!("fields add up to {}", sum);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
