use std::io;

fn main() {
    loop {
        let mut line = String::new();
        let bytes = io::stdin().read_line(&mut line).expect("the input should be text");
        if bytes == 0 {
            println!("read_line gave 0 bytes: the input has ended");
            break;
        }
        println!("{} bytes: {:?}", bytes, line);
    }
}
