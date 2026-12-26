use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut list: Vec<u32> = Vec::new();
    for _ in 0..n {
        list.push(read_line().parse().unwrap());
    }
    let want: u32 = read_line().parse().unwrap();

    // Look at the items one by one, and count each look.
    println!("{} items, looking for {}", list.len(), want);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
