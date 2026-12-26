use std::io;

fn first(list: &[u32]) -> Option<u32> {
    // Check that the list is not empty, then read place 0 with get_unchecked.
    // Write a comment that starts with SAFETY: and says why the unsafe block is fine.
    let _ = list;
    None
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut list: Vec<u32> = Vec::new();
    for _ in 0..n {
        list.push(read_line().parse().unwrap());
    }
    match first(&list) {
        Some(x) => println!("first: {}", x),
        None => println!("empty"),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
