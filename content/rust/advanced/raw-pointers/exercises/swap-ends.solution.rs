use std::io;

fn swap_ends(list: &mut [u32]) {
    if list.len() < 2 {
        return;
    }
    let last = list.len() - 1;
    let start = list.as_mut_ptr();
    // SAFETY: the list has at least two items, so place 0 and place last are different places inside it.
    unsafe {
        std::ptr::swap(start, start.add(last));
    }
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut list: Vec<u32> = Vec::new();
    for _ in 0..n {
        list.push(read_line().parse().unwrap());
    }
    swap_ends(&mut list);
    println!("{:?}", list);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
