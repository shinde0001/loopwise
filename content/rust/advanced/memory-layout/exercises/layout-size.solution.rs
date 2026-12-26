use std::io;

fn info(name: &str) -> (u32, u32) {
    match name {
        "u8" | "bool" => (1, 1),
        "u16" => (2, 2),
        "u32" | "char" => (4, 4),
        "u64" | "f64" => (8, 8),
        _ => (0, 1),
    }
}

fn round_up(n: u32, to: u32) -> u32 {
    (n + to - 1) / to * to
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut offset = 0;
    let mut sum = 0;
    let mut widest = 1;
    for _ in 0..n {
        let (size, align) = info(&read_line());
        offset = round_up(offset, align) + size;
        sum += size;
        if align > widest {
            widest = align;
        }
    }
    let size = round_up(offset, widest);
    println!("size {}, align {}, padding {}", size, widest, size - sum);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
