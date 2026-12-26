use std::io;

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut list: Vec<u32> = Vec::new();
    for _ in 0..n {
        list.push(read_line().parse().unwrap());
    }
    let want: u32 = read_line().parse().unwrap();

    // The list is sorted. Keep the part that may still hold `want`:
    // list[low..high]. Look at the middle, and throw away half.
    let mut low = 0;
    let mut high = list.len();
    let mut steps = 0;
    while low < high {
        steps += 1;
        low = high;
    }
    println!("missing after {} steps ({})", steps, want);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
