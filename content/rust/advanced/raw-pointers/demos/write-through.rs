fn main() {
    let mut seats = [10, 20, 30, 40, 50];
    let start = seats.as_mut_ptr();
    // SAFETY: place 2 is inside the array of five.
    unsafe {
        let p = start.add(2);
        *p = *p + 5;
        p.write(99);
        println!("read back: {}", p.read());
    }
    println!("{:?}", seats);
}
