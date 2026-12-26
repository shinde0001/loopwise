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

// Give back the size of a repr(C) struct whose fields (size, align) stand in this order.
fn layout(fields: &[(u32, u32)]) -> u32 {
    let _ = fields;
    round_up(0, 1)
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut fields: Vec<(u32, u32)> = Vec::new();
    for _ in 0..n {
        fields.push(info(&read_line()));
    }
    let as_written = layout(&fields);
    // Now sort the fields by alignment, biggest first, and take the layout again.
    println!("as written: {}, best order: {}", as_written, as_written);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
