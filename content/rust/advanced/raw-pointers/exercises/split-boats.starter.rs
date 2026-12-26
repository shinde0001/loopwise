use std::io;

// Write split_mut(list: &mut [u32], mid: usize) -> (&mut [u32], &mut [u32])
// with as_mut_ptr, slice::from_raw_parts_mut and add. Check mid <= len first.

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut list: Vec<u32> = Vec::new();
    for _ in 0..n {
        list.push(read_line().parse().unwrap());
    }
    let mid: usize = read_line().parse().unwrap();

    // Add 1 to every item before place mid, and 10 to every item from place mid on.
    println!("{:?} (mid {})", list, mid);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
