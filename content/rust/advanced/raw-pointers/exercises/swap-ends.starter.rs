use std::io;

fn swap_ends(list: &mut [u32]) {
    // Swap the first and the last item with std::ptr::swap and raw pointers.
    // A list of fewer than two items stays as it is.
    let _ = list;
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
