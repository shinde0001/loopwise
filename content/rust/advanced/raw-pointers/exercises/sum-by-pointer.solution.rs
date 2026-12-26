use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut fares: Vec<u32> = Vec::new();
    for _ in 0..n {
        fares.push(read_line().parse().unwrap());
    }

    let start = fares.as_ptr();
    let mut total = 0;
    for i in 0..fares.len() {
        // SAFETY: i is below the length, so start.add(i) is inside the Vec.
        total += unsafe { *start.add(i) };
    }
    println!("total {}", total);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
