fn main() {
    let fares = [450u32, 600, 700, 900];
    let start = fares.as_ptr();
    let mut total = 0;
    for i in 0..fares.len() {
        // SAFETY: i is below the length, so start.add(i) is inside the array.
        total += unsafe { *start.add(i) };
    }
    println!("total {}", total);
    let distance = unsafe { start.add(3) as usize - start as usize };
    println!("place 3 is {} bytes after place 0", distance);
}
