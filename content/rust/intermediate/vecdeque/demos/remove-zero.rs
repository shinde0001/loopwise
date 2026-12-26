fn main() {
    let mut pier = vec!["AB-12", "KL-07", "ZZ-99", "MN-31"];
    let first = pier.remove(0);
    println!("{} boards, {:?} wait", first, pier);
}
