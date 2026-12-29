fn main() {
    let queue: [u32; 4] = [3, 5, 7, 9];
    let full: [bool; 4] = [false, false, true, true];
    println!("a label that is a number: {:?}", queue);
    println!("a label that is a class: {:?}", full);
    let as_class: Vec<u8> = queue.iter().map(|&q| u8::from(q >= 7)).collect();
    println!("the number as a class: {:?}", as_class);
}
