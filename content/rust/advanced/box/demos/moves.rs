fn main() {
    let first = Box::new(String::from("Heron"));
    let second = first;
    println!("{}", first);
    println!("{}", second);
}
