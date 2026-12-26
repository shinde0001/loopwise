use std::io;

/// Gives the item in the middle of the list, without any check.
///
/// # Safety
///
/// The list must not be empty.
unsafe fn middle_unchecked(list: &[u32]) -> u32 {
    unsafe { *list.get_unchecked(list.len() / 2) }
}

fn middle(list: &[u32]) -> Option<u32> {
    if list.is_empty() {
        None
    } else {
        // SAFETY: the list is not empty, as we have just checked.
        Some(unsafe { middle_unchecked(list) })
    }
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut list: Vec<u32> = Vec::new();
    for _ in 0..n {
        list.push(read_line().parse().unwrap());
    }
    match middle(&list) {
        Some(x) => println!("middle: {}", x),
        None => println!("empty"),
    }
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
