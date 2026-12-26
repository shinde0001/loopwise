fn main() {
    let times: Vec<u32> = (0..).map(|k| 480 + k * 45).take(4).collect();
    println!("{:?}", times);
}
