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

fn layout(fields: &[(u32, u32)]) -> u32 {
    let mut offset = 0;
    let mut widest = 1;
    for &(size, align) in fields {
        offset = round_up(offset, align) + size;
        if align > widest {
            widest = align;
        }
    }
    round_up(offset, widest)
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut fields: Vec<(u32, u32)> = Vec::new();
    for _ in 0..n {
        fields.push(info(&read_line()));
    }
    let as_written = layout(&fields);
    fields.sort_by(|a, b| b.1.cmp(&a.1));
    let best = layout(&fields);
    println!("as written: {}, best order: {}", as_written, best);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
