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
    let mut seats = [10, 20, 30, 40, 50];
    let (front, back) = split_mut(&mut seats, 2);
    front[0] += 1;
    back[0] += 1;
    println!("{:?} {:?}", front, back);
    println!("{:?}", seats);
}
