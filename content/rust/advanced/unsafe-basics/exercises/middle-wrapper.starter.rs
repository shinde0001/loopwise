use std::io;

/// Gives the item in the middle of the list, without any check.
///
/// # Safety
///
/// The list must not be empty.
unsafe fn middle_unchecked(list: &[u32]) -> u32 {
    unsafe { *list.get_unchecked(list.len() / 2) }
}

// Write a safe function `middle` that gives None for an empty list, and
// otherwise calls middle_unchecked. Then use it in main.

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut list: Vec<u32> = Vec::new();
    for _ in 0..n {
        list.push(read_line().parse().unwrap());
    }
    println!("{} numbers", list.len());
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
