use std::error::Error;
use std::fmt;
use std::num::ParseIntError;

#[derive(Debug)]
struct LineError {
    line: usize,
    inner: ParseIntError,
}

impl fmt::Display for LineError {
    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {
        write!(f, "line {} is wrong", self.line)
    }
}

impl Error for LineError {
    fn source(&self) -> Option<&(dyn Error + 'static)> {
        Some(&self.inner)
    }
}

fn main() {
    let error = LineError { line: 3, inner: "x".parse::<u32>().unwrap_err() };
    println!("{}", error);
    let mut cause = error.source();
    while let Some(inner) = cause {
        println!("caused by: {}", inner);
        cause = inner.source();
    }
}
