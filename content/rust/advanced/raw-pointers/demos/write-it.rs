fn main() {
    let mut fares = [450, 600, 700, 900, 1200];
    let start = fares.as_mut_ptr();
    let last_place = fares.len() - 1;
    // SAFETY: last_place is below the length, so the pointer stays inside the array.
    unsafe {
        let first = start.read();
        let last = start.add(last_place).read();
        start.write(last);
        start.add(last_place).write(first);
    }
    println!("{:?}", fares);
}
