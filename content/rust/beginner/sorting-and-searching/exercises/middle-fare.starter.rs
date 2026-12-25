use std::io;

fn main() {
    let count = read_number();
    let mut sold = Vec::new();
    for _ in 0..count {
        sold.push(read_number());
    }
    println!("Sold: {:?}", sold);
}

fn read_number() -> u32 {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    line.trim().parse().unwrap()
}
