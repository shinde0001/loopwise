fn main() {
    let mut ports = vec![String::from("Ash Bay")];
    unsafe {
        let first_byte = *ports[0].as_ptr();
        let a = &mut ports;
        let b = &mut ports;
        a.push(String::from("Old Mill"));
        b.push(String::from("Reed Point"));
        println!("{}", first_byte);
    }
}
