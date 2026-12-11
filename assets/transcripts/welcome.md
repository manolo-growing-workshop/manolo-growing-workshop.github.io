**Alex Davey**
*00:00*
Hello everyone. Thank you. Thank you very much for coming. I think I'm Alex.

*00:05*
I'm one of the organizers of the workshop. On growing neural networks and I'm sure you probably know a lot about growing neural networks, maybe more than me. But just to give you a quick overview for those who are not familiar in growing neural networks what we try and do is we start with a very small neural network a small architecture and then over the course of training we try to progressively increase or adapt the architecture to the to the task at hand.

*00:37*
And there are various motivations for this in the literature. This could be for optimization purposes because we observed that like smaller neural networks are better regularized and therefore by the end you might end up with a neural network which generalizes better. This could be for frugality purposes because these small neural networks can be very fast to train initially And so we can save on the overall training times.

*01:06*
It could be for adaptation of the architecture to the task or the problem at hand. You know, we might say that Okay, typically we use like a fixed architecture, but here this is like a very simple or cheap way to adapt the architecture on the fly to the task. and grow it as large as is necessary, but no larger, especially if we don't know the final the final size, the final complexity of the task.

*01:34*
And then in addition to that, there are various applications to the problems which have non-stationary data distributions. So typically we we we grow and then if the data distribution changes it's not clear whether we the the weights will be able to adapt and so if we grow the network there's the possibility to adapt to multiple different data distributions and so this could be for transfer learning or continual or reinforcement learning and so there's a there's a lot of literature on growing neural networks now but one of the one of the one of the things that we've noticed is that these are all different domains with all different motivations but actually they share this kind of common question about How do you grow? Like when you increase your architecture, you also need to think about your new weights, how you initialize them, how you adapt them from the old ones and how to do this in like an intelligent way.

*02:36*
And so this workshop, the idea is really to like bring all of these people who work on growing neural networks together to hopefully like start a discussion about this. So just a quick rundown of the program. We have several talks and coffee breaks, and then we have the lunch and poster session.

*02:54*
You've probably seen the posters already. And then at the end we will have like a panel An open discussion where the the speakers but also anyone else is welcome to join in. And one thing that we would like to do is really like encourage participation from the the audience.

*03:12*
And so in on the web website you can go to slash ask and you can submit a question anonymously or you can put your name and then we will look at the list of questions and these will be questions for the panel discussion later on. So this workshop is called the MANOLO Workshop because one of the main sponsors is the MANOLO EU project. On like trustworthy and frugal ai.

*03:42*
But on top of that we have another a lot of other organizations who have sponsored or helped us financially or non-financially. So just one say quick thank you to them. In addition, thank you to all of the organizers who have made this this like quite last minute in some way workshop due to the change of venue.

*04:04*
everything but made it go quite smoothly in the end I think and also a special thanks to Julien who did a lot of the organization behind the scenes and also the Inria TAU team Just a few notes on practical information before we start. We have a Zulip chat. It's a little bit like Slack.

*04:25*
I think it's quite quiet now, but feel free to talk, especially in the random channel for discussing like what to do after the workshop. And then there's also a live stream, which is probably not very relevant. for you but we will add recordings later on of all of the talks.

*04:43*
I think everyone should have Wi-Fi access but if there's any problem you would let me know or Let one of the other organizers know. And one final note is please return the lanyards. These are loaned to us.

*04:56*
Unfortunately, we did not buy them. So if you could return this, this will make my life much easier later on. And that's it.

*05:03*
So I think the speaker is the introduction. Thank you very much.

