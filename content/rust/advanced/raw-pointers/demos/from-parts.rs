use std::slice;

fn main() {
    let seats = [10, 20, 30, 40, 50];
    let start = seats.as_ptr();
    // SAFETY: start.add(1) and the three places after it are inside the array.
    let middle: &[i32] = unsafe { slice::from_raw_parts(start.add(1), 3) };
    println!("{:?}", middle);
    println!("{}", middle.len());
}
