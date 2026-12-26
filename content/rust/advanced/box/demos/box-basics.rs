fn main() {
    let mut fare = Box::new(450);
    println!("{}", *fare + 50);
    *fare += 100;
    println!("{}", fare);
    let name = Box::new(String::from("Heron"));
    println!("{} has {} letters", name, name.len());
}
