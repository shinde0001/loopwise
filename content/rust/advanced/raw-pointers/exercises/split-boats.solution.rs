use std::io;
use std::slice;

fn split_mut(list: &mut [u32], mid: usize) -> (&mut [u32], &mut [u32]) {
    let len = list.len();
    assert!(mid <= len);
    let start = list.as_mut_ptr();
    // SAFETY: mid <= len, so both parts lie inside the list, and they do not overlap.
    unsafe {
        (
            slice::from_raw_parts_mut(start, mid),
            slice::from_raw_parts_mut(start.add(mid), len - mid),
        )
    }
}

fn main() {
    let n: usize = read_line().parse().unwrap();
    let mut list: Vec<u32> = Vec::new();
    for _ in 0..n {
        list.push(read_line().parse().unwrap());
    }
    let mid: usize = read_line().parse().unwrap();

    let (front, back) = split_mut(&mut list, mid);
    for x in front.iter_mut() {
        *x += 1;
    }
    for x in back.iter_mut() {
        *x += 10;
    }
    println!("{:?}", list);
}

fn read_line() -> String {
    let mut line = String::new();
    io::stdin().read_line(&mut line).unwrap();
    String::from(line.trim())
}
